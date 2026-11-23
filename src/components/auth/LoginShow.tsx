import loginImage from "../../assets/login-image.svg";

export default function LoginShow() {
  return (
    <div className="relative hidden min-h-screen md:block">
      <img
        src={loginImage}
        alt="Illustration of a task checklist"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="relative flex flex-col items-center px-10 pt-16 text-white">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl font-bold text-indigo-600">
          T
        </div>
        <h1 className="text-3xl font-bold">TaskMate</h1>
        <p className="mt-2 text-center text-indigo-100">
          Keep track of what matters, one task at a time.
        </p>
      </div>
    </div>
  );
}
