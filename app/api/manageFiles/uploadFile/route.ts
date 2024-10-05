import { NextRequest, NextResponse } from 'next/server';
import { uploadFile } from '@/app/fileManager/fileManagerServer';

export async function POST(req: NextRequest) {
    const {userEmail, file, filePath } = await req.json();

    const {uploadData, uploadError} = await uploadFile(userEmail, file, filePath)

    if (uploadError){
        return NextResponse.json({ uploadError }, { status: 400 });
    }
    if (uploadData) {
        return NextResponse.json({message: uploadData}, {status: 200})
    }
}