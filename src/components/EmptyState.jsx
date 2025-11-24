const EmptyState = ({ hasSearched, loading }) => {
  return (
    <>
      {!hasSearched && !loading && (
        <div className='text-center py-8 opacity-50'>
          <p className='font-retro text-lg text-slate-500'>
            Ready to track. Enter a generic ID to test the simulation.
          </p>
        </div>
      )}
    </>
  );
};

export default EmptyState;
