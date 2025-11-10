const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function fetchNotes(){
    const res = await fetch(API_URL)
    const data = await res.json()
    return data.slice(0,10).map((item: any)=>({
        id: String(item.id),
        title: item.title,
        content: item.body,
        category: "general",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),

    }))
}