export default function Dashboard() {
   return (
      <div className="space-y-4">
         <h2 className="text-2xl font-bold text-brand-secondary">
            Dashboard Overview
         </h2>
         <p className="text-brand-secondary/70">
         This is a protected route, only for authenticated users.
         </p>
      </div>
   )
}