import CreateRunningForm from '../CreateRunningForm';

export default function CreateRunningFormExample() {
  return (
    <CreateRunningForm 
      onSubmit={(data) => console.log('Form submitted:', data)}
      isPending={false}
    />
  );
}
