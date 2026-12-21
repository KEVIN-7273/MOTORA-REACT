import { useEffect } from "react";

const usePageTitle = (title?: string) => {
  useEffect(() => {
    document.title = title
      ? `${title} | MOTORA`
      : "MOTORA | Spare parts for Korean cars";
  }, [title]);
};

export default usePageTitle;
