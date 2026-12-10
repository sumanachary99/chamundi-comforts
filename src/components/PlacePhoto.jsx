import Photo from './Photo';

/** A place's photo, or a patterned panel with its name where we have no photo we are allowed to use. */
export default function PlacePhoto({ place, sizes }) {
  if (!place.photo) {
    return (
      <span className="place-nophoto" role="img" aria-label={`${place.name}, ${place.what}`}>
        <span>{place.name}</span>
      </span>
    );
  }
  return <Photo name={place.photo} alt={place.alt} cropFrom={place.cropFrom} sizes={sizes} />;
}
