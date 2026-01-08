import React from 'react'
import { makeStyles } from '@material-ui/core/styles';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Button from '@material-ui/core/Button';
import IconButton from '@material-ui/core/IconButton';
import MenuIcon from '@material-ui/icons/Menu';
import Menu from '@material-ui/core/Menu';
import MenuItem from '@material-ui/core/MenuItem';
import { Typography } from '@mui/material';


const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
    },
    menuButton: {
        marginRight: theme.spacing(2),
    },
    title: {
        flexGrow: 1,
    },
    menu: {
        color: 'red'
    }
}));

const Header = () => {

    const classes = useStyles();
    const [anchorEl, setAnchorEl] = React.useState(null);

    const handleClick = (event) => {
        console.log("abre")
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        console.log("cierra")
        setAnchorEl(null);
    };

    return (
        <div className={classes.root}>
        <AppBar position="fixed">
            <Toolbar>
            <IconButton 
                edge="start"
                className={classes.menuButton} 
                color="inherit" 
                aria-controls="simple-menu"
                onClick={handleClick}
            >
                <MenuIcon />
             
            </IconButton>
            <Menu
                id="simple-menu"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
                classes={{paper:'blue'}}
                
            >
                <MenuItem className={classes.menu}  onClick={handleClose}>Profile</MenuItem>
                <MenuItem >Profile</MenuItem>
            </Menu>
            <Button color="inherit">Login</Button>
            </Toolbar>
        </AppBar>
        </div>
    );
}

export default Header;