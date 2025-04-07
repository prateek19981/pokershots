#!/bin/bash

set -x


# Check the deployment status
if [ -f deploy_status.txt ]; then
  DEPLOY_STATUS=$(cat deploy_status.txt)
else
  echo "Deployment status file not found!"
  exit 1
fi

echo "Deployment status: $DEPLOY_STATUS"

# Install jq if not already installed
apt-get update
apt-get install -y jq


if [ $DEPLOY_STATUS -eq 0 ]; then
  STATUS="SUCCESSFUL"
else
  STATUS="FAILED"
fi

# Prepare JSON payload
PAYLOAD=$(jq -n --arg deploy_env "${BITBUCKET_DEPLOYMENT_ENVIRONMENT:-Unknown}" \
                  --arg repository "${BITBUCKET_WORKSPACE}/${BITBUCKET_REPO_SLUG}" \
                  --arg status "$STATUS" \
                  --arg commit_author "${BITBUCKET_COMMIT_AUTHOR:-$(git log -1 --pretty=format:'%an')}" \
                  --arg commit_message "${BITBUCKET_COMMIT_MESSAGE:-$(git log -1 --pretty=format:'%s')}" \
                  --arg branch "${BITBUCKET_BRANCH:-NA}" \
                  --arg commit_hash "${BITBUCKET_COMMIT:-Unknown}" \
                  --arg view_pipeline "${BITBUCKET_GIT_HTTP_ORIGIN}/pipelines/results/${BITBUCKET_BUILD_NUMBER}" \
                  --arg view_commit "${BITBUCKET_GIT_HTTP_ORIGIN}/commits/${BITBUCKET_COMMIT:-Unknown}" \
                  --arg view_repository "${BITBUCKET_GIT_HTTP_ORIGIN}/src/${BITBUCKET_BRANCH:-NA}" \
                  '{
                    "deploy_env": $deploy_env,
                    "repository": $repository,
                    "status": $status,
                    "commit_author": $commit_author,
                    "commit_message": $commit_message,
                    "branch": $branch,
                    "commit_hash": $commit_hash,
                    "quick_links": {
                      "view_pipeline": $view_pipeline,
                      "view_commit": $view_commit,
                      "view_repository": $view_repository
                    }
                  }')

# Print and save the payload for debugging
echo "$PAYLOAD" | jq
echo "$PAYLOAD" > payload.json
PAYLOAD_FILE="payload.json"

# Send notification using curl
HTTP_RESPONSE=$(curl -s -o response.log -w "%{http_code}" -X POST \
                -H "Content-Type: application/json" \
                -d @"$PAYLOAD_FILE" \
                "$webhook_url")

# Output response for debugging
echo "HTTP Response Code: $HTTP_RESPONSE"
cat response.log

# Check for successful notification
if [ "$HTTP_RESPONSE" -ne 200 ]; then
  echo "Failed to send notification. Response code: $HTTP_RESPONSE"
  exit 1
else
  echo "Notification sent successfully!"
fi
