#!/usr/bin/env bash
# ---------------------------------------------------------------
# GitHub Pages 배포 스크립트 (최명재 디지털 전자명함)
#   사용법: bash deploy.sh
#   전제: gh 로그인 완료, public 저장소에 push 권한(또는 저장소 생성 권한)
# ---------------------------------------------------------------
set -euo pipefail
cd "$(dirname "$0")"

OWNER="koreaemt21c-droid"
REPO="card"
BRANCH="main"
URL="https://${OWNER}.github.io/${REPO}/"

echo "[1/4] git 저장소 준비 및 커밋"
if [ ! -d .git ]; then
  git init -b "${BRANCH}"
fi
git add -A
git -c user.name="${OWNER}" -c user.email="${OWNER}@users.noreply.github.com" \
  commit -m "Add digital business card" >/dev/null 2>&1 || echo "  (변경 없음 또는 이미 커밋됨)"

echo "[2/4] GitHub 저장소 확인: ${OWNER}/${REPO}"
if ! gh repo view "${OWNER}/${REPO}" >/dev/null 2>&1; then
  echo "  저장소가 없어 생성을 시도합니다..."
  if ! gh repo create "${OWNER}/${REPO}" --public --description "디지털 전자명함 - 최명재"; then
    echo
    echo "!! 저장소를 만들 권한이 없습니다 (GitHub 연결 권한 제한: 403)."
    echo "   https://github.com/new 에서 이름 '${REPO}', 공개(Public)로 빈 저장소를 만든 뒤"
    echo "   (Pickle GitHub 연결에 이 저장소가 포함되도록 확인한 후) 다시 'bash deploy.sh'를 실행해 주세요."
    exit 1
  fi
fi

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "https://github.com/${OWNER}/${REPO}.git"
else
  git remote add origin "https://github.com/${OWNER}/${REPO}.git"
fi

echo "[3/4] push: ${BRANCH}"
git push -u origin "${BRANCH}"

echo "[4/4] GitHub Pages 활성화"
if ! gh api "repos/${OWNER}/${REPO}/pages" >/dev/null 2>&1; then
  gh api -X POST "repos/${OWNER}/${REPO}/pages" \
    -f "source[branch]=${BRANCH}" -f "source[path]=/" >/dev/null || {
      echo "  Pages 활성화 실패 — 저장소가 public인지, 연결 권한에 Pages(Administration)가 있는지 확인해 주세요."
      exit 1
    }
fi

echo
echo "배포 요청 완료. 1~2분 뒤 아래 주소에서 확인하세요:"
echo "  ${URL}"
gh api "repos/${OWNER}/${REPO}/pages" --jq '"  status: " + (.status // "pending") + "  url: " + (.html_url // "'"${URL}"'")' 2>/dev/null || true
