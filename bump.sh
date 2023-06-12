FILENAME="src/components/Sidemenu/Version.tsx"
CURRENT_VERSION=$(cat $FILENAME | grep -oE 'v[0-9]\.[0-99]*\.[0-99]*' | xargs)
read -p "Your current version is $CURRENT_VERSION, what would you like to bump it to? v" NEW_VERSION
sed -i "" "s/$CURRENT_VERSION/v$NEW_VERSION/" $FILENAME
git add $FILENAME
git commit -m "Bump to version $NEW_VERSION"
git push