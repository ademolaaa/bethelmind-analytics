#!/bin/bash
set -e
echo "Starting Vercel Production Deployment for www.bethelmindanalytics.com..."
cd /root/bethelmind-analytics-vercel
npx vercel --prod
echo "Deployment complete! Testing /affiliates endpoint:"
curl -I https://www.bethelmindanalytics.com/affiliates
