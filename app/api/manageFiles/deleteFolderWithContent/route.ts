import { NextRequest, NextResponse } from 'next/server';
import { deleteFolderWithContents } from '@/app/fileManager/fileManagerServer';

export async function POST(req: NextRequest) {
    const {userEmail, filePath } = await req.json();
    console.log("userEmail: ", userEmail)
    console.log("fullPath: ", filePath)


    const {folderDeleteError, success} = await deleteFolderWithContents(userEmail, filePath)

    if (folderDeleteError){
        return NextResponse.json({ folderDeleteError }, { status: 400 });
    }
    if (success) {
        return NextResponse.json({message: true}, {status: 200})
    }
}