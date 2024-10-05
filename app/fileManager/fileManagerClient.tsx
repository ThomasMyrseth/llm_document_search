"use client"
import { supabase } from '../lib/supabase';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function FileManager() {
    const router = useRouter();
    const [folderStructure, setFolderStructure] = useState<any[]>([]); // Folder structure
    const [selectedFolder, setSelectedFolder] = useState<string>('');  // Selected folder path
    const [file, setFile] = useState<File | null>(null);               // File to upload
    const [message, setMessage] = useState<string | null>(null);       // Feedback message
    const [userEmail, setUserEmail] = useState<string>(); // User email

    //fetch the current logged in user
    useEffect(() => {
        const getUser = async () => {
            const { data: { session }, error } = await supabase.auth.getSession();
            console.log("session", session?.user)
            if (error) {
                console.error('Error retrieving session:', error);
                router.push('/')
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
                setFolderStructure(result.message); // Store the folder structure
            }
        };

        fetchFolderStructure();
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

    // Function to render folder structure recursively
    const renderFolderStructure = (folders: any[]) => {
        return (
            <ul>
                {folders.map((item, index) => (
                    <li key={index}>
                        {item.type === 'folder' ? (
                            <span onClick={() => handleFolderClick(item.name)}>
                                📁 {item.name}
                            </span>
                        ) : (
                            <span>📄 {item.name}</span>
                        )}
                    </li>
                ))}
            </ul>
        );
    };

    // Handle folder click to set the selected folder path
    const handleFolderClick = (folderName: string) => {
        const newSelectedFolder = selectedFolder ? `${selectedFolder}/${folderName}` : folderName;
        setSelectedFolder(newSelectedFolder);
        setMessage(`Selected folder: ${newSelectedFolder}`);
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
                {renderFolderStructure(folderStructure)}
            </div>

            {/* <div className="file-upload">
                <h3>Upload File</h3>
                <input type="file" onChange={handleFileChange} />
                <button onClick={handleFileUpload}>Upload to {selectedFolder || 'root'}</button>
            </div> */}
        </div>
    );
}