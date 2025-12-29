import SinglePost from "./SinglePost";

const instagramData = [
    {
        id: 1111,
        imgSrc: 'assets/vegetables-dishes.png',
    },
    {
        id: 1112,
        imgSrc: 'assets/sweet-food.png',
    },
    {
        id: 1113,
        imgSrc: 'assets/onion-cationg.png',
    },
    {
        id: 1114,
        imgSrc: 'assets/dinner-with-meet.png',
    }
];


export default function Instagramposts() {
    return (
        <div className="instagram__posts">
            {
                instagramData?.map(post => (
                    <SinglePost key={post.id} imgSrc={post.imgSrc} />
                ))
            }
        </div>
    )
}
