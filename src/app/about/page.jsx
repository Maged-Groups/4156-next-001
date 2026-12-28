import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Nav from '@/components/Nav';

import Table from '@/components/entities/users/Table';
import CustomersTable from '@/components/entities/customers/Table'

import  { features, services as ourServices } from '@/data/consts'

const servicesList = ourServices.map(service => <li key={service} className='border-b mx-3 p-2'>{service}</li>);

export default function About() {

    return (
        <div>
            <Header />
            <Nav />
            <h1 className='text-3xl font-black text-sky-800'>About us page</h1>
            <p>This is a paragraph</p>

            <Table />
            
            <CustomersTable />

            <Table />

            <ul>
                {features.map(feature => <li key={feature} className='border-b mx-3 p-2'>{feature}</li>)}
            </ul>

            <hr />
            <hr />

            <ol>
                {servicesList}
            </ol>
            <Footer />
        </div>
    )
}