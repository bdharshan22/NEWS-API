import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import myImage from'../assets/dummy.jpg'

const NewsList = ({title, description, src, url}) => {
  return (
    <Card className='card bg-black text-white mb-3' style={{minWidth: '280px', maxWidth: '320px', flex: '0 0 auto'}}>
      <Card.Img style={{height: '200px', width: '100%', objectFit: 'cover'}} variant="top" src={src? src : myImage} />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-6 fw-bold">{title ? title.slice(0, 50) : "No Title"}</Card.Title>
        <Card.Text className="flex-grow-1 small">
          {description ? description.slice(0, 100) : "No description available"}
        </Card.Text>
        <Button variant="danger" href={url} className="mt-auto" size="sm">Read More</Button>
      </Card.Body>
    </Card>
  );
}

export default NewsList;
