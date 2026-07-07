#!/bin/bash
# ==============================================
# 🚀 Toko Hana - GitHub Pages Deploy Script
# ==============================================
# Script ini memvalidasi semua file siap deploy
# Jalankan dengan: bash deploy.sh
# ==============================================

echo "🏪 Toko Hana - GitHub Pages Deploy Validator"
echo "============================================="
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
ERRORS=0
WARNINGS=0
SUCCESS=0

check_file() {
    if [ -f "$1" ]; then
        SIZE=$(du -h "$1" | cut -f1)
        echo -e "${GREEN}✅${NC} $1 ${YELLOW}($SIZE)${NC}"
        SUCCESS=$((SUCCESS+1))
    else
        echo -e "${RED}❌${NC} $1 MISSING!"
        ERRORS=$((ERRORS+1))
    fi
}

check_dir() {
    if [ -d "$1" ]; then
        COUNT=$(ls -1 "$1" | wc -l)
        echo -e "${GREEN}✅${NC} $1/ ${YELLOW}($COUNT files)${NC}"
        SUCCESS=$((SUCCESS+1))
    else
        echo -e "${RED}❌${NC} $1/ MISSING!"
        ERRORS=$((ERRORS+1))
    fi
}

echo "📁 FILE UTAMA:"
check_file "index.html"
check_file "config.js"
echo ""

echo "📁 KONFIGURASI:"
check_file ".nojekyll"
check_file ".gitignore"
check_file "CNAME"
echo ""

echo "📁 DOKUMENTASI:"
check_file "README.md"
check_file "QUICKSTART.md"
check_file "PANDUAN_DEPLOY.md"
check_file "PANDUAN_GITHUB.md"
check_file "CHANGELOG.md"
echo ""

echo "📁 ASSETS:"
check_dir "assets"
check_file "assets/logo_hana_512.png"
check_file "assets/favicon.png"
echo ""

echo "📁 ICON CUSTOM WARUNG:"
check_file "js/category-icons.js"
check_file "preview-icons.html"
echo ""

echo "📁 SUPABASE SQL:"
check_dir "supabase"
check_file "supabase/schema.sql"
check_file "supabase/policies.sql"
echo ""

echo "============================================="
echo "📊 RINGKASAN:"
echo "   ✅ Success: $SUCCESS"
echo "   ❌ Errors:  $ERRORS"
echo "   ⚠️  Warnings: $WARNINGS"
echo ""

# Check config.js placeholder
echo "🔍 CHECK CONFIG.JS:"
if grep -q "YOUR-PROJECT-ID" config.js; then
    echo -e "${YELLOW}⚠️  config.js masih berisi placeholder${NC}"
    echo "   Jangan lupa edit SUPABASE_URL & SUPABASE_ANON_KEY setelah upload!"
else
    echo -e "${GREEN}✅ config.js sudah berisi URL Supabase yang valid${NC}"
fi
echo ""

# Check total size
TOTAL=$(du -sh . | cut -f1)
echo "📦 TOTAL UKURAN PROJECT: $TOTAL"
echo ""

# Final
if [ $ERRORS -eq 0 ]; then
    echo -e "${GREEN}🎉 SEMUA FILE SIAP DEPLOY!${NC}"
    echo ""
    echo "📋 LANGKAH SELANJUTNYA:"
    echo "   1. Buat repository baru di GitHub: tokohana (Public)"
    echo "   2. Upload semua file di folder ini ke repo"
    echo "   3. Settings → Pages → Branch: main → Save"
    echo "   4. Tunggu 1-2 menit"
    echo "   5. Buka https://USERNAME.github.io/tokohana/"
    echo ""
    echo "📖 Panduan lengkap: baca PANDUAN_GITHUB.md"
else
    echo -e "${RED}❌ Ada file yang missing!${NC}"
    echo "   Silakan restore file yang hilang sebelum deploy."
fi
echo ""
