const UserDetailFeed = ({ image }: { image: string }) => {
  return (
    <img
      src={image}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
      alt=""
    />
  );
};

export default UserDetailFeed;
