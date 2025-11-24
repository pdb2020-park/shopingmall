# GitHub에 프로젝트 푸시 스크립트
# PowerShell에서 실행: .\push-to-github.ps1

Write-Host "GitHub에 프로젝트 푸시를 시작합니다..." -ForegroundColor Green

# Git 설치 확인
try {
    $gitVersion = git --version
    Write-Host "Git 버전: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "오류: Git이 설치되어 있지 않습니다." -ForegroundColor Red
    Write-Host "Git을 설치해주세요: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

# Git 초기화 (이미 초기화되어 있으면 스킵)
if (-not (Test-Path .git)) {
    Write-Host "Git 저장소 초기화 중..." -ForegroundColor Yellow
    git init
} else {
    Write-Host "Git 저장소가 이미 초기화되어 있습니다." -ForegroundColor Green
}

# 원격 저장소 확인 및 추가
$remoteUrl = "https://github.com/pdb2020-park/shopingmall.git"
$existingRemote = git remote get-url origin 2>$null

if ($LASTEXITCODE -eq 0) {
    if ($existingRemote -ne $remoteUrl) {
        Write-Host "원격 저장소 URL 업데이트 중..." -ForegroundColor Yellow
        git remote set-url origin $remoteUrl
    } else {
        Write-Host "원격 저장소가 이미 설정되어 있습니다." -ForegroundColor Green
    }
} else {
    Write-Host "원격 저장소 추가 중..." -ForegroundColor Yellow
    git remote add origin $remoteUrl
}

# 모든 파일 추가
Write-Host "파일 추가 중..." -ForegroundColor Yellow
git add .

# 커밋
Write-Host "커밋 생성 중..." -ForegroundColor Yellow
$commitMessage = "Initial commit: Versé 쇼핑몰 프로젝트 완성"
git commit -m $commitMessage

if ($LASTEXITCODE -ne 0) {
    Write-Host "경고: 변경사항이 없거나 커밋에 실패했습니다." -ForegroundColor Yellow
}

# 브랜치를 main으로 설정
Write-Host "브랜치를 main으로 설정 중..." -ForegroundColor Yellow
git branch -M main

# 푸시
Write-Host "GitHub에 푸시 중..." -ForegroundColor Yellow
Write-Host "인증이 필요할 수 있습니다. GitHub 사용자 이름과 Personal Access Token을 입력해주세요." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "성공! 프로젝트가 GitHub에 푸시되었습니다." -ForegroundColor Green
    Write-Host "저장소 URL: $remoteUrl" -ForegroundColor Cyan
} else {
    Write-Host "푸시 실패. 인증 정보를 확인해주세요." -ForegroundColor Red
    Write-Host "Personal Access Token 생성: https://github.com/settings/tokens" -ForegroundColor Yellow
}

