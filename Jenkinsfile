pipeline {
    agent any

    parameters {
        choice(name: 'VERSION', choices: ['v1', 'v2', 'v3', 'all'], description: 'Select version to build')
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/YOUR_USERNAME/contact-management-system.git'
            }
        }

        stage('Build Images') {
            steps {
                script {
                    if (params.VERSION == 'all' || params.VERSION == 'v1') {
                        sh '''
                            cd versions/v1
                            docker build -t contact-management-system:v1 .
                        '''
                    }
                    if (params.VERSION == 'all' || params.VERSION == 'v2') {
                        sh '''
                            cd versions/v2
                            docker build -t contact-management-system:v2 .
                        '''
                    }
                    if (params.VERSION == 'all' || params.VERSION == 'v3') {
                        sh '''
                            cd versions/v3
                            docker build -t contact-management-system:v3 .
                        '''
                    }
                }
            }
        }

        stage('Push to DockerHub') {
            steps {
                script {
                    withCredentials([usernamePassword(credentialsId: 'docker-credentials', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
                        sh '''
                            echo $DOCKER_PASS | docker login -u $DOCKER_USER --password-stdin
                            
                            if [ "${VERSION}" == "all" ] || [ "${VERSION}" == "v1" ]; then
                                docker tag contact-management-system:v1 $DOCKER_USER/contact-management-system:v1
                                docker push $DOCKER_USER/contact-management-system:v1
                            fi
                            
                            if [ "${VERSION}" == "all" ] || [ "${VERSION}" == "v2" ]; then
                                docker tag contact-management-system:v2 $DOCKER_USER/contact-management-system:v2
                                docker push $DOCKER_USER/contact-management-system:v2
                            fi
                            
                            if [ "${VERSION}" == "all" ] || [ "${VERSION}" == "v3" ]; then
                                docker tag contact-management-system:v3 $DOCKER_USER/contact-management-system:v3
                                docker push $DOCKER_USER/contact-management-system:v3
                            fi
                        '''
                    }
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                script {
                    if (params.VERSION == 'all' || params.VERSION == 'v1') {
                        sh '''
                            kubectl apply -f k8s/v1-deployment.yaml
                            kubectl apply -f k8s/v1-service.yaml
                        '''
                    }
                    if (params.VERSION == 'all' || params.VERSION == 'v2') {
                        sh '''
                            kubectl apply -f k8s/v2-deployment.yaml
                            kubectl apply -f k8s/v2-service.yaml
                        '''
                    }
                    if (params.VERSION == 'all' || params.VERSION == 'v3') {
                        sh '''
                            kubectl apply -f k8s/v3-deployment.yaml
                            kubectl apply -f k8s/v3-service.yaml
                        '''
                    }
                }
            }
        }
    }

    post {
        always {
            sh 'docker logout'
        }
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed!'
        }
    }
}
