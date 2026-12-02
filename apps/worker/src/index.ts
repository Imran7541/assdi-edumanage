import { Worker, Job } from 'bullmq';
import IORedis from 'ioredis';

const connection = new IORedis({
  host: process.env.REDIS_HOST || 'localhost',
  port: Number(process.env.REDIS_PORT) || 6379,
  maxRetriesPerRequest: null,
});

console.log('🚀 ASSDI Async Report & Notification Worker initializing...');

export const reportWorker = new Worker(
  'report-queue',
  async (job: Job) => {
    console.log(`[JOB ${job.id}] Processing export: ${job.name}...`);
    const { reportType, filters } = job.data;

    // Simulate async heavy PDF/Excel compilation
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log(`[JOB ${job.id}] Export completed for type: ${reportType}. Ready for download.`);
    return {
      success: true,
      reportType,
      downloadUrl: `/downloads/reports/${job.id}_${reportType}.pdf`,
      completedAt: new Date(),
    };
  },
  { connection }
);

reportWorker.on('completed', (job) => {
  console.log(`✓ Job ${job.id} has completed successfully!`);
});

reportWorker.on('failed', (job, err) => {
  console.error(`✗ Job ${job?.id} failed with error: ${err.message}`);
});
