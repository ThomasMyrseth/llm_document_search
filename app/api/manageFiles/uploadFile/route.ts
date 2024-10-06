import { NextRequest, NextResponse } from 'next/server';
import { uploadFile } from '@/app/fileManager/fileManagerServer';

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const userEmail = formData.get('userEmail') as string;
        const file = formData.get('file') as File; // Get the file as a Blob
        const filePath = formData.get('filePath') as string;
        const fullFilePath = filePath + '/' + file.name as string

        console.log("user email: ", userEmail);
        console.log("file: ", file);
        console.log("filepath: ", filePath);

        const { uploadData, uploadError } = await uploadFile(userEmail, file, fullFilePath);

        if (uploadError) {
            console.log("upload error: ", uploadError);
            return NextResponse.json({ uploadError }, { status: 400 });
        }

        if (uploadData) {
            console.log("uploadData: ", uploadData);
            return NextResponse.json({ message: uploadData }, { status: 200 });
        }
    } catch (error) {
        console.error("Error processing the formData:", error);
        return NextResponse.json({ error: "Error processing form data" }, { status: 500 });
    }
}