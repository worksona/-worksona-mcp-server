#!/bin/bash

# Build script for Worksona Agents microsite

echo "🚀 Building Worksona Agents Microsite..."
echo ""

# Step 1: Generate agent data
echo "📊 Generating agent data..."
node generate-site-data.js
if [ $? -ne 0 ]; then
    echo "❌ Failed to generate agent data"
    exit 1
fi
echo "✅ Agent data generated"
echo ""

# Step 2: Validate HTML files
echo "🔍 Validating site files..."
if [ ! -f "site/index.html" ]; then
    echo "❌ Missing index.html"
    exit 1
fi
if [ ! -f "site/agents.html" ]; then
    echo "❌ Missing agents.html"
    exit 1
fi
if [ ! -f "site/documentation.html" ]; then
    echo "❌ Missing documentation.html"
    exit 1
fi
if [ ! -f "site/examples.html" ]; then
    echo "❌ Missing examples.html"
    exit 1
fi
echo "✅ All HTML files present"
echo ""

# Step 3: Check CSS and JS files
echo "🎨 Checking assets..."
if [ ! -f "site/css/styles.css" ]; then
    echo "❌ Missing styles.css"
    exit 1
fi
if [ ! -f "site/js/main.js" ]; then
    echo "❌ Missing main.js"
    exit 1
fi
if [ ! -f "site/js/agents.js" ]; then
    echo "❌ Missing agents.js"
    exit 1
fi
echo "✅ All assets present"
echo ""

# Step 4: Check agent data
echo "📁 Verifying agent data..."
if [ ! -f "site/data/agents.json" ]; then
    echo "❌ Missing agents.json"
    exit 1
fi

AGENT_COUNT=$(node -e "const data=require('./site/data/agents.json'); console.log(data.agents.length);")
echo "✅ Agent data verified: $AGENT_COUNT agents"
echo ""

# Step 5: Optional - Create a distribution build
if [ "$1" == "--dist" ]; then
    echo "📦 Creating distribution build..."
    
    # Create dist directory
    rm -rf dist-site
    mkdir -p dist-site
    
    # Copy all site files
    cp -r site/* dist-site/
    
    # Create .nojekyll for GitHub Pages
    touch dist-site/.nojekyll
    
    # Create CNAME if provided
    if [ -n "$CNAME" ]; then
        echo "$CNAME" > dist-site/CNAME
    fi
    
    echo "✅ Distribution build created in dist-site/"
    echo ""
fi

echo "🎉 Microsite build complete!"
echo ""
echo "📍 Site location: ./site/"
echo "🌐 Open site/index.html in your browser to view"
echo ""
echo "Deployment options:"
echo "  • GitHub Pages: Push site/ directory to gh-pages branch"
echo "  • Netlify: Deploy site/ directory"
echo "  • Vercel: Deploy site/ directory"
echo "  • AWS S3: Sync site/ to S3 bucket"
echo ""
