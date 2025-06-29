

const LoadingPage = () => {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center">
      <div className="h-20 w-20 animate-spin rounded-full border-b-2 border-t-2 border-primary border-red-500"></div>
      <h2 className="mt-4 text-xl font-semibold">Đang tải...</h2>
      {/* <p className="mt-2 text-sm text-muted-foreground">Please wait while we prepare your content</p> */}
    </div>
  )
}

export default LoadingPage
