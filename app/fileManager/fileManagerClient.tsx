"use client"
import { supabase } from '../lib/supabase';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import React from 'react';

export default function FileManager() {
    const router = useRouter();
    const [fileTree, setFileTree] = useState<any>({});
    const [selectedFolder, setSelectedFolder] = useState<string>('');  // Selected folder path
    const [newFolderName, setNewFolderName] = useState<string>('');    // New folder name
    const [file, setFile] = useState<File | null>(null);               // File to upload
    const [message, setMessage] = useState<string | null>(null);       // Feedback message
    const [userEmail, setUserEmail] = useState<string>();              // User email

    //fetch the current logged in user
    useEffect(() => {
        const getUser = async () => {
            const { data: { session }, error } = await supabase.auth.getSession();
            if (error) {
                console.error('Error retrieving session:', error);
                router.push('/');
            } else if (session) {
                setUserEmail(session.user.email); // Set the currently logged-in user
            }
        };
        getUser();
    }, []);

    // Fetch folder structure from the server
    useEffect(() => {
        const fetchFolderStructure = async () => {
            const response = await fetch('/api/manageFiles/getFolderStructure', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userEmail, filePath: '' }) // Start from the root, do not add a trailing '/' to filepath
            });

            const result = await response.json();
            if (result.error) {
                setMessage(`Error fetching folder structure: ${result.error}`);
            } else {
                setFileTree(result.message); // Store the folder structure
            }
        };

        if (userEmail) {
            fetchFolderStructure();
        }
    }, [userEmail]);

    // Function to handle new folder creation
    const handleCreateFolder = async () => {
        if (!newFolderName) {
            setMessage('Please enter a folder name.');
            return;
        }

        // Define the full path where the new folder should be created
        const newFolderPath = selectedFolder ? `${selectedFolder}/${newFolderName}` : newFolderName;

        // Call Supabase to create the new folder (empty placeholder)
        const { error } = await supabase.storage.from('company').upload(`${newFolderPath}/.emptyFolderPlaceholder`, new Blob(), {
            upsert: false,
        });

        if (error) {
            setMessage(`Error creating folder: ${error.message}`);
        } else {
            setMessage(`Folder "${newFolderName}" created successfully.`);
            setNewFolderName(''); // Clear the input field
            setSelectedFolder(newFolderPath); // Set the selected folder to the newly created folder
            refreshFolderStructure(); // Refresh the folder structure to display the new folder
        }
    };

    // Refresh the folder structure after a new folder is created
    const refreshFolderStructure = async () => {
        const response = await fetch('/api/manageFiles/getFolderStructure', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userEmail, filePath: '' }) // Start from the root
        });

        const result = await response.json();
        if (result.error) {
            setMessage(`Error refreshing folder structure: ${result.error}`);
        } else {
            setFileTree(result.message); // Update the folder structure with the new folder
        }
    };

    const renderFolderStructure = (folders: any, currentPath: string = '', depth: number = 0) => {
        return (
            <ul className="pl-4">
                {Object.keys(folders).map((itemName, index) => {
                    // Build full path for this folder or file
                    const fullPath = currentPath ? `${currentPath}/${itemName}` : itemName;
    
                    return (
                        <li 
                            key={index} 
                            className={`cursor-pointer py-1 ${selectedFolder === fullPath ? 'bg-red-200' : 'bg-white'} hover:bg-gray-100 transition-all duration-150`}
                            style={{ marginLeft: `${depth * 20}px` }}
                        >
                            {typeof folders[itemName] === 'object' ? (
                                <>
                                    <span 
                                        className="text-blue-600 font-semibold"
                                        onClick={() => handleFolderClick(fullPath)}
                                    >
                                        📁 {itemName}
                                    </span>
                                    {/* Recursively render subfolder contents with increased depth */}
                                    {renderFolderStructure(folders[itemName], fullPath, depth + 1)}
                                </>
                            ) : (
                                <span 
                                    className="text-gray-600"
                                    onClick={() => handleFileClick(fullPath)}
                                >
                                    📄 {itemName}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ul>
        );
    };
    
    // Handle folder click to set the selected folder path
    const handleFolderClick = (folderFullPath: string) => {
        setSelectedFolder(folderFullPath);
        setMessage(`Selected folder: ${folderFullPath}`);
    };
    
    // Handle file click to set the selected file path
    const handleFileClick = (fileFullPath: string) => {
        setSelectedFolder(fileFullPath);
        setMessage(`Selected file: ${fileFullPath}`);
    };

    // Handle file selection
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.length) {
            setFile(e.target.files[0]);
        }
    };

    // Function to handle file upload
    const handleFileUpload = async () => {
        if (!file || !selectedFolder) {
            setMessage('Please select a file and folder to upload.');
            return;
        }
    
        if (!userEmail) {
            setMessage('User email is not available.');
            return;
        }
    
        const formData = new FormData();
        formData.append('file', file);
        formData.append('userEmail', userEmail); // Now it's safe to use userEmail
        formData.append('filePath', selectedFolder);
    
        const response = await fetch('/api/manageFiles/uploadFile', {
            method: 'POST',
            body: formData
        });
    
        const result = await response.json();
        if (result.uploadError) {
            setMessage(`Error uploading file: ${result.uploadError}`);
        } else {
            setMessage('File uploaded successfully.');
        }
    };

    return (
        <div className="p-4 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-700">File Manager</h2>

            {message && (
                <p className="mb-4 text-sm text-gray-500">
                    {message}
                </p>
            )}

            <div className="folder-structure mb-6 border border-gray-200 rounded-lg p-4 bg-gray-50">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Folder Structure</h3>
                {renderFolderStructure(fileTree)}
            </div>

            <div className="file-upload mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Upload File</h3>
                <input 
                    type="file" 
                    onChange={handleFileChange} 
                    className="block mb-3 text-gray-700"
                />
                <button 
                    onClick={handleFileUpload}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-150"
                >
                    Upload to {selectedFolder || 'root'}
                </button>
            </div>

            <div className="create-folder mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Create New Folder</h3>
                <input 
                    type="text" 
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)} 
                    placeholder="New Folder Name"
                    className="block mb-3 px-3 py-2 border border-gray-300 rounded-md"
                />
                <button 
                    onClick={handleCreateFolder}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition duration-150"
                >
                    Create Folder
                </button>
            </div>
        </div>
    );
}