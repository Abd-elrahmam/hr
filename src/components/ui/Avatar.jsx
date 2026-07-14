import { initials } from "../../utils/formatters";

const SIZES = {
  sm: "h-8 w-8 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-16 w-16 text-lg",
  xl: "h-24 w-24 text-2xl",
};

const Avatar = ({ name, photo, size = "md" }) => {
  const sizeClass = SIZES[size] || SIZES.md;

  if (photo) {
    return (
      <img
        src={photo}
        alt={name}
        className={`${sizeClass} rounded-full object-cover ring-2 ring-white shadow-sm`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} flex items-center justify-center rounded-full bg-primary-100 font-semibold text-primary-700 ring-2 ring-white shadow-sm`}
    >
      {initials(name) || "U"}
    </div>
  );
};

export default Avatar;
