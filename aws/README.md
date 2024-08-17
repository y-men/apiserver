
### TODO
- Use aws sdk 
- Use aws cloudfront



### Verify the configuration in LocalStack docker container
- Run the setup script if not configured automatically: 
/docker-entrypoint-initaws.d/setup_resources.sh 

docker-compose down
docker-compose up

docker exec -it localstack-main /bin/bash

aws --endpoint-url=http://localhost:4566 s3 ls
aws --endpoint-url=http://localhost:4566 firehose list-delivery-streams

- List and download the content of s3 recursive: 
```
aws --endpoint-url=http://localhost:4566 s3 ls s3://my-test-bucket/ --recursive

aws --endpoint-url=http://localhost:4566 s3 cp s3://my-test-bucket/data/2024/07/09/14/my-test-stream-2024-07-09-14-47-32-dd45e474-1121-4bb0-94e6-2c510be234a7 ./downloaded-file.json


```

and then:
> cat downloaded-file.json
{"person-name":"John Doe","age":25} 




