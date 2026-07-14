import { CalendarX2 } from "lucide-react";

const EmptyState = ({
  title = "Nothing here yet",
  description = "Content will appear here when available."
}) => {
  return (
    <div className="py-20 flex flex-col items-center">

      <CalendarX2
        size={70}
        className="text-slate-500"
      />

      <h2 className="text-2xl font-semibold mt-6">

        {title}

      </h2>

      <p className="text-slate-400 mt-3">

        {description}

      </p>

    </div>
  );
};

export default EmptyState;