import { NextRequest, NextResponse } from 'next/server';
import { getFolderStructure } from '@/app/fileManager/fileManagerServer';

export async function POST(req: NextRequest) {
    const {userEmail, filePath } = await req.json();

    const filetree = await getFolderStructure(userEmail, filePath)

    if (filetree) {
        console.log(filetree)
        return NextResponse.json({message: filetree}, {status: 200})
    }
    return NextResponse.json({message : "An error getting the fileTree happened" }, { status: 400 });
}