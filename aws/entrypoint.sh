#!/bin/sh

# Wait for LocalStack to start
sleep 5

# Deploy CloudFormation stack to LocalStack
aws --endpoint-url=http://localhost:4566 cloudformation create-stack --stack-name my-stack --template-body file:///docker-entrypoint-initaws.d/template.yml

# Wait for stack creation to complete
aws --endpoint-url=http://localhost:4566 cloudformation wait stack-create-complete --stack-name my-stack

# Verify stack creation
aws --endpoint-url=http://localhost:4566 cloudformation describe-stacks --stack-name my-stack

# List S3 buckets
aws --endpoint-url=http://localhost:4566 s3 ls

# Describe Firehose stream
aws --endpoint-url=http://localhost:4566 firehose describe-delivery-stream --delivery-stream-name my-test-stream

# Execute the default entrypoint
exec "$@"
