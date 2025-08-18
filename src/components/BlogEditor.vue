<template>
  <div class="p-4">
    <h2 class="text-xl font-bold mb-4">Write a Blog Post</h2>
    
    <!-- Quill Editor -->
    <quill-editor
      v-model="content"
      :options="editorOptions"
      style="height: 300px;"
    />

    <!-- Preview Section -->
    <div class="mt-4">
      <h3 class="text-lg font-semibold">Preview</h3>
      <div v-html="content" class="border p-2 rounded bg-gray-50"></div>
    </div>
  </div>
</template>

<script>
import { QuillEditor } from "vue3-quill";

export default {
  name: "BlogEditor",
  components: { QuillEditor },
  data() {
    return {
      content: "", // Stores the formatted text
      editorOptions: {
        theme: "snow", // Default theme
        modules: {
          toolbar: [
            ["bold", "italic", "underline"],        // Text styles
            [{ list: "ordered" }, { list: "bullet" }], // Lists
            ["link", "image"],                     // Links & Images
          ],
        },
      },
    };
  },
};
</script>
