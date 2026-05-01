export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center text-muted-foreground h-75">
      <p>No data yet</p>
      <p className="text-xs mt-1">Upload a dataset or ask a question</p>
    </div>
  );
}
