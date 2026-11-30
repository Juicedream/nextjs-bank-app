export default function Loader({type="spinner", size="medium"}) {
  const loadingType = type === "dots" 
                        ? "loading-dots"
                        : type === "ring"
                        ? "loading-ring"
                        : type === "bars"
                        ? "loading-bars"
                        : type === "infinity"
                        ? "loading-infinity"
                        : "loading-spinner"

  const loaderSize = size === "extra-small"
                        ? "loading-xs"
                        : size === "small"
                        ? "loading-sm"
                        : size === "large"
                        ? "loading-lg"
                        : size === "extra-large"
                        ? "loading-xl"
                        : "loading-md"


  return (
    <span className={`loading ${loadingType} ${loaderSize}`} />
  )
}