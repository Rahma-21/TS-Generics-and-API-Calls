// Task 6: blog-report (Hard)
// Use generics, types and requests in one small program.
//
// - Follow the seven steps in the comment.
// - Do not use any.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 10 users, 100 posts
// Leanne Graham: 10 posts
// Ervin Howell: 10 posts
// Clementine Bauch: 10 posts

const API = "https://jsonplaceholder.typicode.com";

// Mini project: a report about the users of a blog.
// Steps:
// 1. Write the interfaces User (id, name) and Post (id, userId, title).
// 2. Write getJson<T>.
// 3. Load "/users" and "/posts" together with Promise.all.
// 4. Write the generic function countBy<T>(items: T[], getKey: (item: T) => number): Record<number, number>
//    It counts how many items have each key.
// 5. Use countBy to count the posts of every user (the key is userId).
// 6. Print the number of users and the number of posts, like: 3 users, 30 posts
// 7. Print one line for each of the first three users, like: Name: 4 posts

// 1. Write the interfaces User (id, name) and Post (id, userId, title).
interface User{
    id: number;
    name: string;
}
interface Post{
    id: number;
    userId: number;
    title: string;
}

// 2. Write getJson<T>.
async function getJson<T>(path:string): Promise<T>{
    const response = await fetch(API + path);

    if(!response.ok) throw new Error("HTTP" + response.status);

    return response.json();
}

// 3. Load "/users" and "/posts" together with Promise.all.
async function Load(): Promise<[User[], Post[]]> {

    const response =  await Promise.all([
        getJson<User[]>("/users"),
        getJson<Post[]>("/posts")
    ]);
    return response;
}

// 4. Write the generic function countBy<T>(items: T[], getKey: (item: T) => number): Record<number, number>
//    It counts how many items have each key.
function countBy<T>(items: T[], getKey: (item: T) => number): Record<number, number>{

    const count:  Record<number, number> = {}
    items.forEach((item) => {

        const key = getKey(item);

        if(count[key]){count[key]++;} 

        else{count[key] = 1;}
    })
    return count;
}

async function main(): Promise<void> {

const [users, posts] = await Load();

// 5. Use countBy to count the posts of every user (the key is userId).
const postCount = countBy(posts, (post) => post.userId);

// 6. Print the number of users and the number of posts, like: 3 users, 30 posts
console.log(` ${users.length} users, ${posts.length} posts`)

// 7. Print one line for each of the first three users, like: Name: 4 posts
users.slice(0, 3).forEach((user) => {
     console.log(`${user.name}: ${postCount[user.id]} posts`);
});
}

main()