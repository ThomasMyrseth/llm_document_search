"use server"

import { supabase } from "../lib/supabase"
import { FileObject } from '@supabase/storage-js';

export async function uploadFile(userEmail: string, file: File, filePath: string) {
  console.log("uploading file")
  const domain :string = userEmail.split('@')[1].split('.')[0];
  const bucketPath: string = `${domain}/${filePath}`;
  console.log("bucket path: ", bucketPath)

  const { data: uploadData, error: uploadError } = await supabase.storage
      .from('company')
      .upload(bucketPath, file);

  console.log("uploadData: ", uploadData)
  console.log("uploadError", uploadError)
  return { uploadData, uploadError };
}



export async function deleteFolderWithContents(userEmail: string, folderPath: string) {
    const domain :string = userEmail.split('@')[1].split('.')[0];
    const fullPath: string = `${domain}/${folderPath}`;

    console.log("userEmail: ", userEmail)
    console.log("fullPath: ", fullPath)

    // Step 1: List all the files and folders in the folder
    const { data: folderContents, error: listError } = await supabase
        .storage
        .from('company') // Replace 'company' with your bucket name
        .list(fullPath, { limit: 100, offset: 0 });

    if (listError) {
        console.error('Error listing folder contents:', listError);
        return { error: listError };
    }

    // Step 2: Collect file paths to delete
    if (folderContents && folderContents.length > 0) {
        const pathsToDelete: string[] = folderContents.map(item => `${fullPath}/${item.name}`);

        // Step 3: Delete all files in the folder
        const { error: deleteError } = await supabase
            .storage
            .from('company')
            .remove(pathsToDelete);

        if (deleteError) {
            console.error('Error deleting folder contents:', deleteError);
            return { error: deleteError };
        }
    }

    // Step 4: Delete the folder itself (folder is considered a path, so deleting its contents empties it)
    const { error: folderDeleteError } = await supabase
        .storage
        .from('company')
        .remove([fullPath]); // This removes the folder path

    if (folderDeleteError) {
        console.error('Error deleting folder:', folderDeleteError);
        return { folderDeleteError };
    }

    console.log(`Folder "${folderPath}" and its contents were deleted successfully.`);
    return { success: true };
}





interface FileTree {
  [key: string]: string | FileTree; // The key can be a folder (FileTree) or a file (string).
}

// Recursive function to fetch folder contents and build the tree
async function getNextLevel(path: string): Promise<FileTree> {
  
  const { data, error } = await supabase.storage
    .from('company')
    .list(path, { limit: 100, offset: 0 });

  if (error) {
    console.error(`Error fetching folder structure for ${path}:`, error);
    return {};
  }

  const folderTree: FileTree = {};

  for (const item of data) {
    if (item.name.includes('.')) {//its a file
      folderTree[item.name] = 'file'
    }
    else { //its a folder
      folderTree[item.name] = await getNextLevel(`${path}/${item.name}`);
    }
  }

  return folderTree;
}

export async function getFolderStructure(userEmail: string, rootPath: string): Promise<FileTree> {
  const domain: string = userEmail.split('@')[1].split('.')[0];
  const root: string = `${domain}${rootPath}`; // hotmail

  // Start populating the file tree from the root
  const filetree: FileTree = await getNextLevel(root);
  
  return filetree;
}


