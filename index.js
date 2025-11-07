const Box = props => {
    const {type,bgColor,size,condition} = props;
    let flexDirection;
        let justifyContent;
         if (condition==='cond1'){
             flexDirection='row'
             justifyContent='center'

         }
         if (condition==='cond2'){
             flexDirection='column'
             justifyContent='flex-end'

         }
    return (
        
        <div style={{display:'flex',flexDirection:flexDirection,justifyContent:justifyContent}}>
        <div style={{backgroundColor:bgColor,height:size,width:size,textAlign:'center',border:'none',color:'#ffffff',display:'flex',flexDirection:'column',justifyContent:'center',margin:'10px'}}>
               {type}
        </div>
        </div>
    )
}

const element = (
                <div className='container'>
                    <div className='row'>
                      <div className='col-12'>
                          <div className='Boxes-container'>
                                 <h1 className='boxes-heading'>Boxes</h1>
                                
                                <div className='box-card1 d-block d-md-none'>
                               
                                <Box condition="cond1" type='Small' bgColor='#fbbf24' size="100px"/>
                                 <Box condition="cond1" type='Medium ' bgColor='#38bdf8' size="200px"/>
                                <Box condition="cond1" type='Large' bgColor='#ec4899' size="300px"/>
                               
                                </div> 
                                 <div className='box-card2 d-none d-md-block'>
                               
                                <Box condition="cond2" type='Small' bgColor='#fbbf24' size="100px"/>
                                 <Box condition="cond2" type='Medium ' bgColor='#38bdf8' size="200px"/>
                                <Box  condition="cond2" type='Large' bgColor='#ec4899' size="300px"/>
                               
                                </div> 
                               
                          </div>

                     </div>

                  </div>

                </div>
)

ReactDOM.render(element, document.getElementById("root"));

