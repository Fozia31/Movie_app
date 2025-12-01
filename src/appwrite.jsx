// import { Query } from "appwrite";

// const PROGECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
// const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
// const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;

// const appwrite = new appwrite();

// const client = new Client()
//     .setEndPoint('https://cloud.appwrite.io/v1')
//     .setProject(PROGECT_ID)

// const database = new Database(client)

// export const updateSearchCount = async (searchTerm , movies) =>{

//     // console.log(PROGECT_ID,DATABASE_ID,COLLECTION_ID);
//     try{
//         const result = await database.listDocuments(DATABASE_ID,COLLECTION_ID,queries:[
//             Query.equal('searchTerm',searchTerm),

//         ])

//     if (result.documents.length>0){
//         const doc = result.documents[0]

//     }

//     }catch

// }