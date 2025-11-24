@echo off
REM GitHub에 프로젝트 푸시 배치 파일
REM 더블클릭하거나 명령 프롬프트에서 실행: push-to-github.bat

echo GitHub에 프로젝트 푸시를 시작합니다...

REM Git 설치 확인
git --version >nul 2>&1
if errorlevel 1 (
    echo 오류: Git이 설치되어 있지 않습니다.
    echo Git을 설치해주세요: https://git-scm.com/download/win
    pause
    exit /b 1
)

REM Git 초기화
if not exist .git (
    echo Git 저장소 초기화 중...
    git init
) else (
    echo Git 저장소가 이미 초기화되어 있습니다.
)

REM 원격 저장소 설정
git remote get-url origin >nul 2>&1
if errorlevel 1 (
    echo 원격 저장소 추가 중...
    git remote add origin https://github.com/pdb2020-park/shopingmall.git
) else (
    echo 원격 저장소가 이미 설정되어 있습니다.
)

REM 파일 추가
echo 파일 추가 중...
git add .

REM 커밋
echo 커밋 생성 중...
git commit -m "Initial commit: Versé 쇼핑몰 프로젝트 완성"

REM 브랜치 설정
echo 브랜치를 main으로 설정 중...
git branch -M main

REM 푸시
echo GitHub에 푸시 중...
echo 인증이 필요할 수 있습니다. GitHub 사용자 이름과 Personal Access Token을 입력해주세요.
git push -u origin main

if errorlevel 1 (
    echo 푸시 실패. 인증 정보를 확인해주세요.
    echo Personal Access Token 생성: https://github.com/settings/tokens
) else (
    echo 성공! 프로젝트가 GitHub에 푸시되었습니다.
    echo 저장소 URL: https://github.com/pdb2020-park/shopingmall.git
)

pause

