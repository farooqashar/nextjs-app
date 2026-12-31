import Head from 'next/head';
import Link from 'next/link';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import styles from './app.module.css';


export default function App() {

  return (

    <div >
      <Head>
        <title>FireRoad053</title>
      </Head>

      <main>

          <div>

          <Card style={{
        backgroundColor: 'rgb(224, 20, 20)'}} variant="outlined">

            <CardContent>
              <Typography className = {styles.cardLarge} variant="h1" component="h2" color="blue" gutterBottom>
                  <center>FireRoad053</center>        
              </Typography>
              <center>
              <img src = "https://fireroad.mit.edu/catalogs/fireroad_logo.png" ></img>
              </center>
            </CardContent>

      </Card>

<center>
         <Typography variant="h3" component="h3" color="text.secondary" gutterBottom>
                  You can light your path through MIT with other course scheduling services. But only FireRoad053 can reasonable <span style={{color:"blue", display:"block"}}><i><strong>OPTIMIZE</strong></i></span> your journey through this mystical land.
              </Typography>
              <br></br>
                            <Typography component="h4" color="text.secondary" gutterBottom>
FireRoad053 is the new best way to plan your path through MIT. Plan for both the upcoming semester and the years ahead, all in one place. You can view up-to-date course requirements and browse subjects.
              </Typography>
<br></br>
            <Button component={Link} href="/Classes" variant="contained">Play around with classes information!</Button>
          <br></br>
          <br></br>
          <br></br>

            <Button component={Link} href="/Input" variant="contained">Enter Information To Plan Your Classes!</Button>


</center>


      </div>
        
      </main>

    </div>
  )

}