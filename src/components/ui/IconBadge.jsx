/** Round badge around a lucide-react icon, for example <IconBadge icon={Leaf} />. */
export default function IconBadge({ icon: Icon, className = 'bg-brand text-white' }) {
  return (
    <span aria-hidden="true" className={`grid size-14 shrink-0 place-items-center rounded-full ${className}`}>
      <Icon className="size-6" strokeWidth={1.75} />
    </span>
  );
}
