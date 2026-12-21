import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Nav from '@/components/Nav';


export default function About() {
    return (
        <div>
            <Header></Header>
            <Nav></Nav>
            <h1 class='text-3xl font-black text-sky-800'>About us page</h1>
            <p>This is a paragraph</p>
            <ul>
                <li>Lorem, ipsum.</li>
                <li>Corporis, laboriosam!</li>
                <li>Ipsum, reprehenderit.</li>
                <li>Earum, quidem.</li>
                <li>Quo, non.</li>
                <li>In, culpa.</li>
                <li>Commodi, ducimus?</li>
                <li>Labore, ex!</li>
                <li>Laudantium, soluta?</li>
                <li>Tenetur, nihil.</li>
            </ul>

            
            <Footer></Footer>
        </div>
    )
}