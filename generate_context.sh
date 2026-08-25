#!/bin/bash

OUTPUT_FILE="llm_debug_context.txt"

# Clear or create the output file
> "$OUTPUT_FILE"

echo "Collecting files for LLM debugging..."

# Helper function to format and append file contents
dump_file() {
    local filepath="$1"
    # Only append if the file actually exists
    if [ -f "$filepath" ]; then
        echo "Adding: $filepath"
        echo "================================================================" >> "$OUTPUT_FILE"
        echo "File: $filepath" >> "$OUTPUT_FILE"
        echo "================================================================" >> "$OUTPUT_FILE"
        cat "$filepath" >> "$OUTPUT_FILE"
        # Add a couple of blank lines for readability between files
        echo -e "\n\n" >> "$OUTPUT_FILE"
    fi
}

# 1. Core Configuration & Dependencies
# These tell the LLM exactly what environment, plugins, and build rules you are running.
dump_file "package.json"
dump_file "vite.config.js"
dump_file "svelte.config.js"
dump_file "tailwind.config.js"

# 2. SvelteKit Root Templates
# These show how the app mounts to the DOM and loads global styles.
dump_file "src/app.html"
dump_file "src/app.css"

# 3. Application Code (Routes and Lib)
# We use 'find' to grab all Svelte and JS files in the src folder.
# We explicitly ignore the old main.js and App.svelte in case you haven't deleted them yet.
find src -type f \( -name "*.svelte" -o -name "*.js" \) \
    ! -name "main.js" \
    ! -name "App.svelte" \
    | sort | while read -r file; do
    dump_file "$file"
done

echo "Done! Context compiled successfully."
echo "You can now provide the contents of '$OUTPUT_FILE' to the LLM."
