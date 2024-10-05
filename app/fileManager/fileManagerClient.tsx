"use client"
import { supabase } from '../lib/supabase';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import React from 'react';

export default function FileManager() {
    const router = useRouter();
    const [fileTree, setFileTree] = useState<any>({});
    const [selectedFolder, setSelectedFolder] = useState<string>('');  // Selected folder path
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

    // Function to handle file upload
    const handleFileUpload = async () => {
        if (!file || !selectedFolder) {
            setMessage('Please select a file and folder to upload.');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('userEmail', userEmail);
        formData.append('filePath', selectedFolder);

        const response = await fetch('/api/upload-file', {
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

    const renderFolderStructure = (folders: any, currentPath: string = '', depth: number = 0) => {
        return (
            <ul>
                {Object.keys(folders).map((itemName, index) => {
                    // Build full path for this folder or file
                    const fullPath = currentPath ? `${currentPath}/${itemName}` : itemName;
    
                    return (
                        <li 
                            key={index} 
                            style={{ marginLeft: `${depth * 20}px` }} 
                            className={selectedFolder === fullPath ? 'bg-red-200' : 'bg-white'}
                        >
                            {typeof folders[itemName] === 'object' ? (
                                <>
                                    <span onClick={() => handleFolderClick(fullPath)}>
                                        📁 {itemName}
                                    </span>
                                    {/* Recursively render subfolder contents with increased depth */}
                                    {renderFolderStructure(folders[itemName], fullPath, depth + 1)}
                                </>
                            ) : (
                                <span onClick={() => handleFileClick(fullPath)}>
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

    return (
        <div>
            <h2>File Manager</h2>
            {/* <p>{message}</p> */}

            <div className="folder-structure">
                <h3>Folder Structure</h3>
                {renderFolderStructure(fileTree)}
            </div>

            {/* <div className="file-upload">
                <h3>Upload File</h3>
                <input type="file" onChange={handleFileChange} />
                <button onClick={handleFileUpload}>Upload to {selectedFolder || 'root'}</button>
            </div> */}
        </div>
    );
}