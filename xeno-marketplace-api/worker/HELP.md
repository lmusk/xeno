B1: build image java wrapper
    docker build -t vunt/java-worker-wrapper-python -f Dockerfile.wrapper .

B2: build image python on java wrapper
    docker build -t vunt/worker-python .

B3: Run container test
    docker-compose up --scale portal_api=3

push to aws

aws ecr get-login-password --region ap-northeast-1 | docker login --username AWS --password-stdin 912192498505.dkr.ecr.ap-northeast-1.amazonaws.com

docker build -t xeno-dev-portal-java-worker-wrapper-python  -f Dockerfile.wrapper .

docker tag xeno-dev-portal-java-worker-wrapper-python:latest 912192498505.dkr.ecr.ap-northeast-1.amazonaws.com/xeno-dev-portal-java-worker-wrapper-python:latest

docker push 912192498505.dkr.ecr.ap-northeast-1.amazonaws.com/xeno-dev-portal-java-worker-wrapper-python:latest