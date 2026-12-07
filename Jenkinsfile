pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                bat 'docker compose run --rm -T build'
            }
        }

        stage('Testes') {
            steps {
                bat 'docker compose run --rm -T testes'
            }
        }
    }
}