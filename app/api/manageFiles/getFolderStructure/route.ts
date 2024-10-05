import { NextRequest, NextResponse } from 'next/server';
import { getFolderStructure } from '@/app/fileManager/fileManagerServer';

export async function POST(req: NextRequest) {
    const {userEmail, filePath } = await req.json();

    const {data, error} = await getFolderStructure(userEmail, filePath)

    if (error){
        console.log(error)
        return NextResponse.json({ error }, { status: 400 });
    }
    if (data) {
        console.log(data)
        return NextResponse.json({message: data}, {status: 200})
    }
}