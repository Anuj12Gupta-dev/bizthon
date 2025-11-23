import React from 'react'
import {ethers} from "ethers"

const CrowdFund = async () => {
    const contractAddress = "0xDEe11f5A07F0516a92B2aE9F90dA8d6288984e1c"; //check contract adrss if error
    const provider = new ethers.BrowserProvider(window.ethereum)
    const signer = await provider.getSigner();
    
    console.log(signer)
    console.log(provider)
  return (
    <div>crowdFund</div>
  )
}

export default CrowdFund