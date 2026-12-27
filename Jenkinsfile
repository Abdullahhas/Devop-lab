pipeline {
    agent any

    stages {
        stage('Checkout Code') {
            steps {
                git branch: 'master', url: 'https://github.com/Abdullahhas/Devop-lab.git'
            }
        }
        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
        stage('Build Docker Image') {
            steps {
                sh 'docker build -t inventory-api .'
            }
        }
        stage('Deploy Container') {
            steps {
                sh '''
                docker stop inventory-container || true
                docker rm inventory-container || true
                docker run -d -p 3000:3000 --name inventory-container inventory-api
                '''
            }
        }
    }
}
EOF