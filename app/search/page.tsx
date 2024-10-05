"use server"

import FileManager from "../fileManager/fileManagerClient"
import React from "react"

export default async function Search() {
    return(<>
         <h1>Welcome to search</h1>
         < FileManager />
    </>)
}