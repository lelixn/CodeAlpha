import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const CardSkeleton = () => {
  return (
    <Skeleton
      height={300}
      borderRadius={24}
    />
  );
};

export default CardSkeleton;