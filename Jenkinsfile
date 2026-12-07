pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                bat '''
                    docker run --rm --name build-%BUILD_NUMBER% -v "%WORKSPACE%:/app" -w /app node:22 sh -c "npm ci && npm run build"
                '''
            }
        }

        stage('Testes') {
            steps {
                bat '''
                    docker run --rm --name teste-%BUILD_NUMBER% -v "%WORKSPACE%:/app" -w /app node:22 sh -c "npm ci && npm test"
                '''
            }
        }
    }
}