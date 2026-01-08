import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import Paper from '@material-ui/core/Paper';

const useStyles = makeStyles({
  table: {
    minWidth: 650,
  },
});

const BasicTable = ({
   header=[],
   rows=[]
  }) => {

  const classes = useStyles();

  return (
    <TableContainer component={Paper}>
      <Table className={classes.table} size="small" aria-label="a dense table">
        <TableHead>
          <TableRow>
            {
              header.map(item => (
                  <TableCell align="right"> {item.title} </TableCell>
              ))
            }
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((item) => ( 
            <TableRow key={item.name}>
              {Object.keys(item).map((key) => (
                  <TableCell component="th" scope="row">
                    {item[key]}
                  </TableCell>
                ))
              }
            </TableRow>
            ))
          }
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default BasicTable;
