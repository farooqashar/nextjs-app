import { useState, useEffect } from "react";
import Typography from '@mui/material/Typography';
import axios from "axios";
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import { red } from '@mui/material/colors';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LinkIcon from '@mui/icons-material/Link';

export default function Course(props) {

const [course,setCourse] = useState(props.course)
const [dataCourse, setDataCourse] = useState()
const [rating, setRating] = useState()
const [description, setDescription] = useState()
const [instructors, setInstructors] = useState()
const [title, setTitle] = useState()
const [url,setURL] = useState()
const [prereqs,setPreReqs] = useState()
const [related,setRelated] = useState()
const [units,setUnits] = useState()



  const [expanded, setExpanded] = useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

const getData = () => {
     axios.get(`https://fireroad.mit.edu/courses/lookup/${props.course}`)
      .then(res => {
        const data = res.data;
        setRating(data.rating)
        setDescription(data.description)
        setInstructors(data.instructors)
        setTitle(data.title)
        setURL(data.url)
        setPreReqs(data.prereqs)
        setRelated(data.related_subjects)
        setDataCourse(data)
        setUnits(data.total_units)
      })
}


  useEffect(() => {
    getData()
  },[props.course]);

  const handleClick = (e) => {
    e.preventDefault();
    return;
 }

return (
        <>

<br></br>
<Card sx={{ maxWidth: 345 }}>
      <CardHeader
        avatar={
          <Avatar aria-label="course" sx={{ bgcolor: red[500] }}>
            {props.course}
          </Avatar>
        }
        title={title}
        subheader={props.course}
      />
      <CardContent>
        <Typography variant="body2" color="text.secondary" component="p">
            {description}
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        {url && (
          <IconButton href={url} aria-label="Course website">
            <LinkIcon />
          </IconButton>
        )}
        <IconButton
          sx={(theme) => ({
            transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
            marginLeft: 'auto',
            transition: theme.transitions.create('transform', {
              duration: theme.transitions.duration.shortest,
            }),
          })}
          onClick={handleExpandClick}
          aria-expanded={expanded}
          aria-label="show more"
        >
          <ExpandMoreIcon />
        </IconButton>
      </CardActions>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography component="p" gutterBottom>Rating: {rating}</Typography>
            <Typography component="p" gutterBottom>Instructors: {instructors}</Typography>
            <Typography component="p" gutterBottom>Units: {units}</Typography>
        </CardContent>
      </Collapse>
    </Card>
    <br></br>
    <br></br>
    <br></br>
    </>
)

}