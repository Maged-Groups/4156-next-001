export default function Header () {
    return(
        <header className="min-h-10">
            <h1 className='text-red-600'>My Website</h1>

            <div className='py-4'>
                <label htmlFor='searching_box'>Search</label>
                <input id='searching_box' type="search" className='border' />
            </div>
        </header>
    )
}