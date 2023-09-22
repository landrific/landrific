// components/DetailsPage.tsx
import { useRouter } from 'next/router';

const DetailsPage = () => {
  const router = useRouter();
  const { id } = router.query;

  // Fetch data related to 'id' (e.g., from an API or local data)

  return (
    <div>
      <h1>Details Page for ID {id}</h1>
      {/* Display content related to 'id' */}
    </div>
  );
};

export default DetailsPage;
