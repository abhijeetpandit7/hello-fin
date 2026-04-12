const { CloudBuildClient } = require('@google-cloud/cloudbuild');
const { Storage } = require('@google-cloud/storage');
const fs = require('fs');
const path = require('path');
const archiver = require('archiver');
const { execSync } = require('child_process');

// Configuration
const PROJECT_ID = 'promptfinance';
const REGION = 'asia-south2';
const KEY_FILE = 'gcp-key.json';
const BUCKET_NAME = `${PROJECT_ID}-source-builds`;
const SERVICE_NAME = 'hello-fin';

async function deploy() {
  console.log('🚀 Starting deployment on your behalf...');

  const storage = new Storage({ keyFilename: KEY_FILE });
  const cb = new CloudBuildClient({ keyFilename: KEY_FILE });

  // 1. Ensure bucket exists
  const bucket = storage.bucket(BUCKET_NAME);
  const [exists] = await bucket.exists();
  if (!exists) {
    console.log(`📦 Creating bucket ${BUCKET_NAME}...`);
    await storage.createBucket(BUCKET_NAME, { location: REGION });
  }

  // 2. Zip the source code
  const zipPath = path.join(__dirname, 'source.zip');
  const output = fs.createWriteStream(zipPath);
  const archive = archiver('zip', { zlib: { level: 9 } });

  console.log('📦 Zipping source code (ignoring node_modules and .next)...');
  
  const promise = new Promise((resolve, reject) => {
    output.on('close', resolve);
    archive.on('error', reject);
  });

  archive.pipe(output);
  
  // Add files, respecting .gitignore patterns manually here for simplicity
  archive.glob('**/*', {
    ignore: [
      'node_modules/**', 
      '.next/**', 
      'source.zip', 
      '.git/**', 
      'scripts/deploy.js',
      'gcp-key.json',
      '.env.local',
      '.env'
    ]
  });
  
  await archive.finalize();
  await promise;

  // 3. Upload zip to GCS
  const fileName = `source-${Date.now()}.zip`;
  console.log(`📤 Uploading source to gs://${BUCKET_NAME}/${fileName}...`);
  await bucket.upload(zipPath, { destination: fileName });

  // 4. Trigger Build
  console.log('🏗️  Triggering Cloud Build...');
  const [operation] = await cb.createBuild({
    projectId: PROJECT_ID,
    build: {
      source: {
        storageSource: {
          bucket: BUCKET_NAME,
          object: fileName,
        }
      },
      // We use the cloudbuild.yaml file already in the source
      // But we can also define steps here to be sure.
      // Re-using the logic from cloudbuild.yaml
      steps: [
        {
          name: 'gcr.io/cloud-builders/docker',
          args: ['build', '--tag', `asia-south2-docker.pkg.dev/${PROJECT_ID}/${SERVICE_NAME}:latest`, '.']
        },
        {
          name: 'gcr.io/cloud-builders/docker',
          args: ['push', `asia-south2-docker.pkg.dev/${PROJECT_ID}/${SERVICE_NAME}:latest`]
        },
        {
          name: 'gcr.io/google.com/cloudsdktool/cloud-sdk',
          entrypoint: 'gcloud',
          args: [
            'run', 'deploy', SERVICE_NAME,
            '--image', `asia-south2-docker.pkg.dev/${PROJECT_ID}/${SERVICE_NAME}:latest`,
            '--region', REGION,
            '--platform', 'managed',
            '--allow-unauthenticated',
            '--port', '8080',
            '--set-secrets', 'GOOGLE_GENERATIVE_AI_API_KEY=GOOGLE_GENERATIVE_AI_API_KEY:latest'
          ]
        }
      ]
    }
  });

  console.log(`✅ Build triggered! Operation ID: ${operation.name}`);
  console.log('You can track progress in the Google Cloud Console under Cloud Build.');
  
  // Cleanup
  fs.unlinkSync(zipPath);
}

deploy().catch(err => {
  console.error('❌ Deployment failed:', err);
  process.exit(1);
});
