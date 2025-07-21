import { Typography } from '@mui/material';

const MuiTypography = () => {
  return (
    <>
      {/* Headings */}
      <Typography variant="h1">h1 Heading</Typography>
      <Typography variant="h2">h2 Heading</Typography>
      <Typography variant="h3">h3 Heading</Typography>

      <Typography variant="h4" component="h1" gutterBottom>
        h4 Heading - Changing the Semantic HTML Tag with the component Prop
      </Typography>

      {/* Explanation */}
      <Typography variant="body1">
        The <code>component</code> prop allows you to specify a different semantic HTML tag to render
        the text, while still applying the styles of the Typography component.
      </Typography>
      <Typography variant="body1">
        The <code>gutterBottom</code> adds bottom margin to the content.
      </Typography>

      {/* Smaller Headings */}
      <Typography variant="h5">h5 Heading</Typography>
      <Typography variant="h6">h6 Heading</Typography>

      {/* Subtitles */}
      <Typography variant="subtitle1">Sub-Title 1</Typography>
      <Typography variant="subtitle2">Sub-Title 2</Typography>

      {/* Body Text */}
      <Typography variant="body1">
        16px - body1 variant (rendered as &lt;p&gt;) — Lorem ipsum dolor sit amet consectetur
        adipisicing elit. Saepe maxime molestiae consequatur cumque earum corporis, eligendi expedita,
        ipsam voluptas odio consequuntur sequi porro ex eius ad accusantium velit rerum aliquid.
      </Typography>

      <Typography variant="body2">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi facere, officiis sapiente
        unde quibusdam ducimus earum, ratione tenetur suscipit fugit dignissimos esse praesentium vel
        dolore explicabo soluta debitis vero magni.
      </Typography>
    </>
  );
};

export default MuiTypography;
